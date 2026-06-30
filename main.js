
let frm = document.createElement('form');
frm.style.maxWidth = '420px';
frm.style.margin = '60px auto';
frm.style.padding = '30px';
frm.style.backgroundColor = '#f4d5d5';

frm.style.border = '1px solid #e0e0e0';
frm.style.borderRadius = '10px';
frm.style.boxShadow = '0 6px 20px rgba(0,0,0,0.08)';
frm.style.fontFamily = 'Arial, sans-serif';
 
let title = document.createElement('h3');
title.textContent = "Student List";
title.style.textAlign = 'center';
title.style.marginBottom = '20px';
title.style.fontSize = '22px';
 
let inpt = document.createElement('input');
inpt.type = 'text';
inpt.placeholder = 'Student name';
inpt.style.width = '68%';
inpt.style.padding = '10px 12px';
inpt.style.border = '1px solid #ccc';
inpt.style.borderRadius = '6px';
inpt.style.fontSize = '14px';
inpt.style.outline = 'none';
inpt.style.transition = 'border-color 0.2s ease';
 
inpt.addEventListener('focus', () => { 

    inpt.style.borderColor = '#2980b9'; });
inpt.addEventListener('blur', () => {
     inpt.style.borderColor = '#ccc'; });
 
let btn = document.createElement('button');
btn.type = 'submit';
btn.textContent = "Add";
btn.style.padding = '10px 10px';
btn.style.marginLeft = '10px';
btn.style.border = 'none';
btn.style.borderRadius = '6px';
btn.style.backgroundColor = '#27ae60';
btn.style.color = '#ffffff';
btn.style.fontSize = '14px';
btn.style.cursor = 'pointer';
btn.style.transition = 'background-color 0.2s ease';
 
btn.addEventListener('mouseenter', () => {

     btn.style.backgroundColor = '#219150'; });
btn.addEventListener('mouseleave', () => { 
    btn.style.backgroundColor = '#27ae60'; });
 

let errorMsg = document.createElement('div');
errorMsg.style.color = '#c0392b';
errorMsg.style.backgroundColor = '#fdecea';
errorMsg.style.border = '1px solid #f5c6cb';
errorMsg.style.borderRadius = '10px';

errorMsg.style.padding = '10px 10px';
errorMsg.style.fontSize = '15px';
errorMsg.style.marginTop = '10px';
errorMsg.style.display = 'none';


 
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
}
 
function clearError() {
  errorMsg.style.display = 'none';
}
 
let paragraph = document.createElement('p');
paragraph.style.textAlign = 'center';
paragraph.style.marginTop = '20px';
paragraph.style.fontWeight = 'bold';
paragraph.style.color = '#2c3e50';
paragraph.style.fontSize = '14px';
paragraph.style.letterSpacing = '0.5px';
 
let emptyMsg = document.createElement('p');
emptyMsg.textContent = "No students found.";
emptyMsg.style.textAlign = 'center';
emptyMsg.style.color = '#999999';
emptyMsg.style.fontStyle = 'italic';
emptyMsg.style.fontSize = '13px';
 
let count = 0;

frm.appendChild(title);
frm.appendChild(inpt);
frm.appendChild(btn);
frm.appendChild(errorMsg);
frm.appendChild(paragraph);
frm.appendChild(emptyMsg);
document.body.appendChild(frm);
 
let firstul = document.createElement('ul');
firstul.style.listStyle = 'none';
firstul.style.padding = '0';
firstul.style.marginTop = '15px';

frm.appendChild(firstul);
 
let studentsSave = [];
 
function updateCounter() {
  paragraph.textContent = `Total Students: ${count}`;
  emptyMsg.style.display = count === 0 ? 'block' : 'none';
}
 
updateCounter();
 
frm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearError();
  let inputValue = inpt.value.trim();
 
  if (inputValue.length < 3 || inputValue.length > 20) {
    showError("Name must be between 3 and 20 characters.");
    return;
  }
 
  if (studentsSave.includes(inputValue)) {
    showError("Student already exists.");
    return;
  }
 
  let list = document.createElement('li');
  list.style.display = 'flex';
  list.style.alignItems = 'center';
  list.style.justifyContent = 'space-between';
  list.style.backgroundColor = '#f7f9fa';
  list.style.padding = '10px 10px';
  list.style.marginBottom = '10px';
  list.style.borderRadius = '5px';
  list.style.border = '1px solid #eee';
  list.style.opacity = '0';
  list.style.transform = 'translateY(-6px)';
  list.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
 
  let nameSpan = document.createElement('span');
  nameSpan.textContent = inputValue;
  nameSpan.style.color = '#2c3e50';
  nameSpan.style.fontSize = '14px';
 
  let btnEdit = document.createElement('button');
  btnEdit.textContent = 'Edit';
  btnEdit.style.marginLeft = '8px';
  btnEdit.style.padding = '6px 10px';
  btnEdit.style.border = 'none';
  btnEdit.style.borderRadius = '5px';
  btnEdit.style.backgroundColor = '#2980b9';
  btnEdit.style.color = '#ffffff';
  btnEdit.style.fontSize = '10px';
  btnEdit.style.cursor = 'pointer';
 
  let btnDelete = document.createElement('button');
  btnDelete.textContent = 'Delete';
  btnDelete.style.marginLeft = '10px';
  btnDelete.style.padding = '6px 10px';
  btnDelete.style.border = 'none';
  btnDelete.style.borderRadius = '5px';
  btnDelete.style.backgroundColor = '#e74c3c';
  btnDelete.style.color = '#ffffff';
  btnDelete.style.fontSize = '12px';
  btnDelete.style.cursor = 'pointer';

 
  list.appendChild(nameSpan);
  list.appendChild(btnEdit);
  list.appendChild(btnDelete);
 
  firstul.appendChild(list);
  // trigger the fade/slide-in transition
  requestAnimationFrame(() => {
    list.style.opacity = '1';
    list.style.transform = 'translateY(0)';
  });
 
  count++;
  updateCounter();
  studentsSave.push(inputValue);
 
  inpt.value = '';
  inpt.focus();
 
  // delete a student
  btnDelete.addEventListener('click', function () {
    list.remove();
    count--;
    updateCounter();
    let idx = studentsSave.indexOf(nameSpan.textContent);
    if (idx > -1) studentsSave.splice(idx, 1);
  });
 
  // edit the student name
  btnEdit.addEventListener('click', () => {
    clearError();
    if (btnEdit.textContent === 'Edit') {
      let inputField = document.createElement('input');
      inputField.type = 'text';
      inputField.value = nameSpan.textContent;
      inputField.style.padding = '6px 8px';
      inputField.style.border = '1px solid #2980b9';
      inputField.style.borderRadius = '5px';
      inputField.style.fontSize = '14px';
      inputField.style.outline = 'none';
      nameSpan.replaceWith(inputField);
      inputField.focus();
      btnEdit.textContent = 'Save';
      btnEdit.style.backgroundColor = '#16a085';
      btnEdit._inputField = inputField;
    }
     else {

      let inputField = btnEdit._inputField;
      let newValue = inputField.value.trim();
      let oldValue = nameSpan.textContent;
 
      if (newValue.length < 3 || newValue.length > 20) {
        showError("Name must be between 3 and 20 characters.");
        return;
      }
      if (newValue !== oldValue && studentsSave.includes(newValue)) {
        showError("Student already exists.");
        return;
      }
 
      nameSpan.textContent = newValue;
      inputField.replaceWith(nameSpan);
      btnEdit.textContent = 'Edit';
      btnEdit.style.backgroundColor = '#2980b9';
 
      let idx = studentsSave.indexOf(oldValue);
      if (idx > -1) studentsSave[idx] = newValue;
 
      updateCounter();
    }
    

  });
   localStorage.setItem('students', JSON.stringify(studentsSave));
});


// let frm = document.createElement('form');
// frm.style.maxWidth = '400px';
// frm.style.margin = '50px auto';
// frm.style.padding = '20px';
// frm.style.fontFamily = 'Arial';
// frm.style.border = '1px solid gray';
// frm.style.borderRadius = '8px';
 
// let title = document.createElement('h3');
// title.textContent = "Student List";
// title.style.textAlign = 'center';
 
// let inpt = document.createElement('input');
// inpt.style.padding = '8px';
// inpt.style.width = '60%';
 
// let btn = document.createElement('button');
// btn.textContent = "add student";
// btn.style.padding = '8px';
// btn.style.marginLeft = '5px';
// btn.style.backgroundColor = 'green';
// btn.style.color = 'white';
// btn.style.border = 'none';
// btn.style.borderRadius = '5px';
 
// let errorMsg = document.createElement('p');
// errorMsg.style.color = 'red';
// errorMsg.style.display = 'none';
 
// let paragraph = document.createElement('p');
// paragraph.textContent = "Total students : 0";
// paragraph.style.fontWeight = 'bold';
 
// let emptyMsg = document.createElement('p');
// emptyMsg.textContent = "No students found.";
// emptyMsg.style.color = 'gray';
 
// let count = 0;
 
// frm.appendChild(title);
// frm.appendChild(inpt);
// frm.appendChild(btn);
// frm.appendChild(errorMsg);
// frm.appendChild(paragraph);
// frm.appendChild(emptyMsg);
// document.body.appendChild(frm);
 
// let firstul = document.createElement('ul');
// firstul.style.listStyle = 'none';
// firstul.style.padding = '0';
// frm.appendChild(firstul);
 

// let saved = localStorage.getItem('students');
// //  if saved is truthy use JSON.parse(saved) otherwise use []
// let studentsSave = saved ? JSON.parse(saved) : [];
 
// function updateCounter() {
//   paragraph.textContent = `Total students : ${count}`;
 
//   if (count === 0) {
//     emptyMsg.style.display = 'block';
//   } else {
//     emptyMsg.style.display = 'none';
//   }
// }
 
// updateCounter(); 
 

// studentsSave.forEach(function (inputValue) {

//   let list = document.createElement('li');
//   list.style.display = 'flex';
//   list.style.justifyContent = 'space-between';
//   list.style.backgroundColor = '#eee';
//   list.style.padding = '8px';
//   list.style.marginTop = '5px';
 
//   let nameSpan = document.createElement('span');
//   nameSpan.textContent = inputValue;
 
//   let btnDelete = document.createElement('button')
//   btnDelete.textContent = 'Delete';
//   btnDelete.style.marginLeft = '5px';
//   btnDelete.style.backgroundColor = 'red';
//   btnDelete.style.color = 'white';
//   btnDelete.style.border = 'none';
 
//   let btnEdit = document.createElement('button')
//   btnEdit.textContent = 'Edit';
//   btnEdit.style.marginLeft = '5px';
//   btnEdit.style.backgroundColor = 'blue';
//   btnEdit.style.color = 'white';
//   btnEdit.style.border = 'none';
 
//   list.appendChild(nameSpan);
//   list.appendChild(btnEdit);
//   list.appendChild(btnDelete);
//   firstul.appendChild(list);
 
//   count++;
 
//   btnDelete.addEventListener('click', function(){
//     list.remove();
//     count--;
//     updateCounter();
//     let index = studentsSave.indexOf(nameSpan.textContent);
//     studentsSave.splice(index, 1);
//     localStorage.setItem('students', JSON.stringify(studentsSave));
//   })
 
//   btnEdit.addEventListener('click', () => {

//     errorMsg.style.display = 'none';
 
//     if (btnEdit.textContent === 'Edit') {
//       let inputField = document.createElement('input');
//       inputField.type = 'text';
//       inputField.value = nameSpan.textContent;
//       list.replaceChild(inputField, nameSpan);
 
//       btnEdit.textContent = 'Save';
//       btnEdit.savedInput = inputField;
 
//     } else {
//       let inputField = btnEdit.savedInput;
//       let newValue = inputField.value.trim();
//       let oldValue = nameSpan.textContent;
 
//       if (newValue.length < 3 || newValue.length > 20) {
//         errorMsg.textContent = "the minimun is 3 littres and the max is 20";
//         errorMsg.style.display = 'block';
//         return;
//       }
 
//       if (newValue !== oldValue && studentsSave.includes(newValue)) {
//         errorMsg.textContent = "Student already exists.";
//         errorMsg.style.display = 'block';
//         return;
//       }
 
//       nameSpan.textContent = newValue;
//       list.replaceChild(nameSpan, inputField);
//       btnEdit.textContent = 'Edit';
 
//       let index = studentsSave.indexOf(oldValue);
//       studentsSave[index] = newValue;
//       localStorage.setItem('students', JSON.stringify(studentsSave));
//     }
//   })
// });
 
// updateCounter(); 
 
// frm.addEventListener('submit', (event) => {
//   event.preventDefault();
//   let inputValue = inpt.value;
 
//   errorMsg.style.display = 'none'; // hide old error first
 
//   if (inputValue.length < 3 || inputValue.length > 20) {
//     errorMsg.textContent = "the minimun is 3 littres and the max is 20";
//     errorMsg.style.display = 'block';
//     return;
//   }
 
//   if (studentsSave.includes(inputValue)) {
//     errorMsg.textContent = "Student already exists.";
//     errorMsg.style.display = 'block';
//     return;
//   }
 
//   let list = document.createElement('li');
//   list.style.display = 'flex';
//   list.style.justifyContent = 'space-between';
//   list.style.backgroundColor = '#eee';
//   list.style.padding = '8px';
//   list.style.marginTop = '5px';
 
//   let nameSpan = document.createElement('span');
//   nameSpan.textContent = inputValue;
 
//   let btnDelete = document.createElement('button')
//   btnDelete.textContent = 'Delete';
//   btnDelete.style.marginLeft = '5px';
//   btnDelete.style.backgroundColor = 'red';
//   btnDelete.style.color = 'white';
//   btnDelete.style.border = 'none';
 
//   let btnEdit = document.createElement('button')
//   btnEdit.textContent = 'Edit';
//   btnEdit.style.marginLeft = '5px';
//   btnEdit.style.backgroundColor = 'blue';
//   btnEdit.style.color = 'white';

//   btnEdit.style.border = 'none';
 
//   list.appendChild(nameSpan);
//   list.appendChild(btnEdit);

//   list.appendChild(btnDelete);
//   firstul.appendChild(list);
 
//   count++;
//   updateCounter();
//   studentsSave.push(inputValue);
//   localStorage.setItem('students', JSON.stringify(studentsSave));
 
//   inpt.value = '';
 
//   // delete this student
//   btnDelete.addEventListener('click', function(){
//     list.remove(); 
//     count--;
//     updateCounter();
//     let index = studentsSave.indexOf(nameSpan.textContent);
//     studentsSave.splice(index, 1);
//     localStorage.setItem('students', JSON.stringify(studentsSave));
//   })
 
//   // edit this student
//   btnEdit.addEventListener('click', () => {
//     errorMsg.style.display = 'none';
 
//     if (btnEdit.textContent === 'Edit') {
    
//       let inputField = document.createElement('input');
//       inputField.type = 'text';
//       inputField.value = nameSpan.textContent; 
//       list.replaceChild(inputField, nameSpan);
 
//       btnEdit.textContent = 'Save';
//       btnEdit.savedInput = inputField; 
 
//     } else {
//       // save the new name
//       let inputField = btnEdit.savedInput;
//       let newValue = inputField.value.trim();
//       let oldValue = nameSpan.textContent;
 
//       if (newValue.length < 3 || newValue.length > 20) {
//         errorMsg.textContent = "the minimun is 3 littres and the max is 20";
//         errorMsg.style.display = 'block';
//         return;
//       }
 
//       if (newValue !== oldValue && studentsSave.includes(newValue)) {
//         errorMsg.textContent = "Student already exists.";
//         errorMsg.style.display = 'block';
//         return;
//       }
 
//       nameSpan.textContent = newValue; 
//       list.replaceChild(nameSpan, inputField);
//       btnEdit.textContent = 'Edit';
 
//       let index = studentsSave.indexOf(oldValue);
//       studentsSave[index] = newValue;
//       localStorage.setItem('students', JSON.stringify(studentsSave));
//     }
//   })
// })