const inserts=document.getElementById("insert");
window.addEventListener("keyup",function(e){
    inserts.innerHTML=`<table border cellpadding="50px">
  <tr>
    <th>key</th>
    <th>keycode</th>
    <th>code</th>
  </tr>
  <tr>
    <td>${e.key===" "?"space":e.key}</td>
    <td>${e.keyCode}</td>
    <td>${e.code}</td>
  </tr>
</table>`
})