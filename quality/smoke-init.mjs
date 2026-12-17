import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
const root=path.resolve(new URL('..',import.meta.url).pathname);
let src=fs.readFileSync(path.join(root,'app.js'),'utf8').replace(/^import .*;\s*$/mg,'');
class El{constructor(id=''){this.id=id;this.classList={add(){},remove(){},toggle(){},contains(){return false}};this.dataset={};this.style={};this.children=[];this.value='';this.checked=false;this.disabled=false;this.files=[];this.elements={};this.textContent='';this.innerHTML='';this.href='';this.src='';this.scrollTop=0;this.scrollHeight=0;this.clientHeight=0;this.className=''} addEventListener(){} querySelector(){return new El()} querySelectorAll(){return []} closest(){return null} appendChild(){} reset(){} focus(){} scrollIntoView(){} setAttribute(){} removeAttribute(){} getAttribute(){return null}}
const els=new Map();const document={getElementById(id){if(!els.has(id))els.set(id,new El(id));return els.get(id)},querySelectorAll(){return []},addEventListener(){},querySelector(){return new El()},createElement(){return new El()},body:new El('body')};
class Provider{setCustomParameters(){}}
const noop=()=>{};const ctx={console,document,window:{addEventListener:noop},history:{state:null,pushState(){},back(){},replaceState(){}},location:{pathname:'/'},navigator:{onLine:true},Notification:undefined,FormData:class{},URLSearchParams,crypto:{randomUUID:()=> '12345678-1234-1234-1234-123456789012'},setTimeout:noop,setInterval:noop,clearInterval:noop,confirm:()=>true,prompt:()=>'',fetch:async()=>({ok:true,json:async()=>({})}),
 initializeApp:()=>({}),getAuth:()=>({}),GoogleAuthProvider:Provider,getFirestore:()=>({}),signInWithPopup:async()=>{},signInWithRedirect:async()=>{},getRedirectResult:()=>Promise.resolve(null),onAuthStateChanged:()=>noop,signOut:async()=>{},
 enableMultiTabIndexedDbPersistence:()=>Promise.resolve(),getDocsFromCache:async()=>({size:0}),getDocs:async()=>({docs:[],size:0}),getDoc:async()=>({exists:()=>false,data:()=>({})}),setDoc:async()=>{},updateDoc:async()=>{},deleteDoc:async()=>{},doc:(...x)=>({id:'x'}),collection:(...x)=>({}),query:(...x)=>({}),where:noop,orderBy:noop,limit:noop,collectionGroup:noop,onSnapshot:()=>noop,serverTimestamp:()=>0,writeBatch:()=>({set:noop,update:noop,commit:async()=>{}}),runTransaction:async(db,fn)=>fn({get:async()=>({exists:()=>false,data:()=>({})}),set:noop,update:noop}),
};
try{vm.runInNewContext(src,ctx,{filename:'app.js',timeout:5000});console.log('PASS: app.js top-level initialization smoke test');}catch(e){console.error(e.stack);process.exit(1)}
