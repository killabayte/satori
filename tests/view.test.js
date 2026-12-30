const test = require('node:test');
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const vm = require('node:vm');
const path = require('node:path');
const root = path.join(__dirname, '..');
const html = execFileSync('python3',['-c','import build; print(build.render())'],{cwd:root,encoding:'utf8'});

// Exercise the built script and action handlers without relying on a browser.
// This checks generated markup and transitions, not layout, clipboard or audio.
function session() {
  const elements = {};
  const listeners = {};
  for(const [,id] of html.matchAll(/\bid="([^"]+)"/g)) {
    elements[id] = {
      setAttribute(k,v){this[k]=v}, focus(){}, showModal(){this.open=true}, close(){this.open=false}
    };
  }
  let checks=[];
  const document = {
    getElementById:id=>elements[id],
    addEventListener(key,fn){listeners[key]=fn},
    querySelectorAll(selector){
      assert.equal(selector,'input:checked');
      return checks.map(value=>({value}));
    }
  };
  vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],
    {document,window:{scrollTo(){}}},{timeout:2000});
  const read = ()=>elements.stage.innerHTML;
  function click(...actions) {
    for(const action of actions) {
      const current = html.split('<script>')[0]+read();
      assert.ok(current.includes('data-action="'+action+'"'),action);
      listeners.click({target:{closest:()=>({dataset:{action}})}});
      assert.ok(!read().includes('undefined'));
    }
    return read();
  }
  return {click,read,elements,mark(...indices){checks=indices}};
}

test('the compiled artifact has no remote dependencies or persistent learner storage',()=>{
  assert.doesNotMatch(html,/\{\{(?:PARENT|MENTOR|VIEW|CORE)\}\}|https?:\/\/|getUserMedia|localStorage|sessionStorage|indexedDB|fetch\(/);
  assert.match(html,/connect-src 'none'/);
  assert.match(html,/v\.localService/);
  assert.match(html,/xMidYMid meet/);
});
test('picture and help outputs match all quantities',()=>{
  const {click,read}=session();
  const lit=()=>read().split('fill="url(#silk)"').length-1;
  assert.equal(lit(),7);
  click('n7','n3');
  assert.equal(lit(),8);
  assert.match(click('n2','n4'),/после перевода/);
  click('reset','skip','skip');
  assert.equal(lit(),7);
  assert.equal(read().split('stroke-dasharray=').length-1,3);
  assert.match(click('skip'),/Семь и ещё три/);
  assert.match(click('transfer','skip'),/Пропуск/);
  assert.match(click('reset','n3','n4'),/получилось без подсказки/);
});
test('sibling modes reset evidence and export only fixed instructions',()=>{
  const {click,read,elements}=session();
  click('n1','prompt');
  assert.ok(elements.promptDialog.open);
  assert.match(elements.promptText.value,/offline activity/);
  click('close','adult','prompt');
  assert.match(elements.promptText.value,/platform engineer/);
  assert.doesNotMatch(elements.promptText.value,/offline activity/);
  click('close','child');
  assert.match(read(),/seven/);
  assert.doesNotMatch(read(),/раскатить/);
});
test('all adult decisions and counterarguments reach the unseen self-check',()=>{
  for(let i=0;i<3;i++) for(let j=0;j<2;j++){
    const {click,mark}=session();
    assert.doesNotMatch(click('adult'),/pick0/);
    click('open','pick'+i,'open','pick'+j);
    assert.doesNotMatch(click('transfer'),/checkbox/);
    assert.equal(click('rubric').match(/checkbox/g).length,4);
    mark(0,2);
    assert.match(click('finish'),/2 из 4/);
  }
});
