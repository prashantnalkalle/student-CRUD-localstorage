const stdcontainer = document.getElementById('stdcontainer')
const stdform = document.getElementById('stdform')
const fname = document.getElementById('fname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const contact = document.getElementById('contact')
const addstd = document.getElementById('addstd')
const updatestd = document.getElementById('updatestd')

let stdArr =[]


if(JSON.parse( localStorage.getItem('stdArr'))){
    stdArr =JSON.parse( localStorage.getItem('stdArr'))
}


function snackbar(msg){
    Swal.fire({
        title : msg,
        icon : 'success',
        timer : 3000
    })
}

function templating(arr){
    let result =``

    arr.forEach((ele,i) =>{
        result +=`<tr id='${ele.std_id}'>
					<td>${i+1}</td>
					<td>${ele.fname} ${ele.lname}</td>
					<td>${ele.email}</td>
					<td>${ele.contact}</td>
                    <td><i role='button' class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i></td>
                    <td><i role='button' class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i></td>
				</tr>`
    })


    stdcontainer.innerHTML = result;

}

function onsubmit(ele){
    ele.preventDefault()

    let newstd ={
        fname : fname.value,
        lname : lname.value,
        email : email.value,
        contact : contact.value,
        std_id : Date.now().toString()
    }

    stdArr.push(newstd)

    localStorage.setItem('stdArr',JSON.stringify(stdArr))

    stdform.reset()

    let tr = document.createElement('tr')
    tr.id = newstd.std_id

    tr.innerHTML =`<td>${stdArr.length}</td>
					<td>${newstd.fname} ${newstd.lname}</td>
					<td>${newstd.email}</td>
					<td>${newstd.contact}</td>
                    <td><i role='button' class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i></td>
                    <td><i role='button' class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i></td>
				    `

    stdcontainer.append(tr)

    snackbar(`The New Student ${newstd.fname} ${newstd.lname} is added Successfully!!!`)

}

function OnRemove(ele){
    let removeId = ele.closest('tr').id

    let getconfirm = confirm('Are You Sure You Want to Remove?')

    if(getconfirm){
        let index = stdArr.findIndex(ele => ele.std_id == removeId)

        let removeObj =  stdArr.splice(index,1)

        localStorage.setItem('stdArr',JSON.stringify(stdArr))

        ele.closest('tr').remove()

        let alltr = document.querySelectorAll('#stdcontainer tr')

        alltr.forEach((ele,i) => ele.firstElementChild.innerText = i+1 )

        
        snackbar(`The New Student ${removeObj[0].fname} ${removeObj[0].lname} is Removed!!!`)

    }
}

function Onedit(ele){
    let editId = ele.closest('tr').id

    localStorage.setItem('editId',editId)

    let editobj = stdArr.find(ele => ele.std_id == editId)

    fname.value = editobj.fname
    lname.value = editobj.lname
    email.value = editobj.email
    contact.value = editobj.contact

    addstd.classList.add('d-none')
    updatestd.classList.remove('d-none')
}

function onUpdate(){
    let updateId = localStorage.getItem('editId')

    let updateObj = {
        fname : fname.value,
        lname : lname.value,
        email : email.value,
        contact : contact.value,
        std_id : updateId

    }

    let index = stdArr.findIndex(ele => ele.std_id == updateId)

    stdArr[index] = updateObj

    localStorage.setItem('stdArr',JSON.stringify(stdArr))

    stdform.reset()

    let tr = document.getElementById(updateId).children

    tr[1].innerText = `${updateObj.fname} ${updateObj.lname}`
    tr[2].innerText = updateObj.email
    tr[3].innerText = updateObj.contact

    addstd.classList.remove('d-none')
    updatestd.classList.add('d-none')

    snackbar(`The Info Of Student ${updateObj.fname} ${updateObj.lname} is updated Successfully!!!`)

}





templating(stdArr)
stdform.addEventListener('submit',onsubmit)
updatestd.addEventListener('click',onUpdate)

