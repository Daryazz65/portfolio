const input=document.querySelector('#file-input')
const state=document.querySelector('#file-state')
const zone=document.querySelector('#dropzone')

function showFile(file){
  if(!file){state.textContent='Файл пока не выбран';return}
  const size=file.size<1024*1024?`${Math.max(1,Math.round(file.size/1024))} КБ`:`${(file.size/1024/1024).toFixed(1)} МБ`
  state.textContent=`${file.name} · ${size}`
}

input.addEventListener('change',()=>showFile(input.files?.[0]))
zone.addEventListener('dragover',event=>{event.preventDefault();zone.classList.add('dragover')})
zone.addEventListener('dragleave',()=>zone.classList.remove('dragover'))
zone.addEventListener('drop',event=>{event.preventDefault();zone.classList.remove('dragover');showFile(event.dataTransfer.files?.[0])})
