// // // let elBtn = document.getElementsByTagName("button");
// // // console.log(elBtn[0]);
// // const elBtn = document.querySelector(".js-btn");

// // function handleClick(evt){
// //     console.log(evt.altKey)
// //     // if(evt.shiftKey) alert('Good bye world');
// //     // else alert('Hello world');
// //     // alert('Hello world')  
// // }
// // elBtn.addEventListener("click", handleClick)
// // // alert('Hello world')

// // const elBox = document.querySelector(".box");

// // // let enterCount = 0;
// // // elBox.addEventListener("mouseenter", function(){
// // //     elBox.style.backgroundColor = 'black';
// // //     enterCount += 1;
// // //     console.log(`Enter ishladi`, enterCount)
// // // });
// // // let outCount = 0;
// // // elBox.addEventListener("mouseout", function(){
// // //     elBox.style.backgroundColor = 'red';
// // //     outCount += 1;
// // //     console.log(`Out ishladi`, outCount)
// // // });
// // // elBox.addEventListener("mousemove", function(evt){
// // //    elBox.style.background = `rgb(${evt.x}, ${evt.y}, ${evt.clientX})`;
// // // });


// const elForm = document.querySelector(".js-form");
// const elUsernameInp = document.querySelector(".js-username-inp");
// // const elLastnameInp = elForm.querySelector(".js-lastname-inp");
// // const elEmailInp = elForm.querySelector(".js-email-inp");
// // const elPasswordInp = elForm.querySelector(".js-password-inp");
// // // {
// // //     username: 'Muhsinbek'
// // // }

// // let emailRegex = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
// // let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,15}$/;
// // elForm.addEventListener("submit", function(evt){
// //     try{
// //         evt.preventDefault();
// //         let user = {
// //             username: elUsernameInp.value,
// //             lastname: elLastnameInp.value,
// //             email: elEmailInp.value,
// //             password: elPasswordInp.value
// //         };
// //         if(!user.username) throw new Error('Username is required !');
// //         if(!user.lastname) throw new Error('Lastname is required !');
// //         if(!user.email) throw new Error('Email is required !');
// //         if(!emailRegex.test(user.email)) throw new Error('Email is invalid !');
// //         if(!user.password) throw new Error('Password is required !');
// //         if(!passwordRegex.test(user.password)) throw new Error('Password is invalid !');
// //         console.log('Hammasi joyida')
// //     }catch(err){
// //         alert(err.message)
// //     }
// // });

// // elUsernameInp.addEventListener("keyup", function(evt){
// //     let value = evt.target.value;
// //     if(evt.keyCode == 13 && value == "admin3344"){
// //         console.log("ishladi")
// //     }else{
// //         console.log("Siz admin emassiz")
// //     }
// // })

// const elSelect = document.querySelector(".js-select");
// elSelect.addEventListener("change", function(evt){
//     let value = evt.target.value;
//     if(value == 'black'){
//         document.body.style.background = 'black';
//     }else{
//         document.body.style.background = 'white';
//     }
// })

// // click
// // mouseenter
// // mouseout
// // mousemove
// // keyup
// // change
// // submit

const elParentBox = document.querySelector(".js-parent-class");
// let newEl = document.createElement('h1');
// newEl.textContent = 'Hello guys';
// let newEl2 = document.createElement('h1');
// newEl2.textContent = 'Hello girls';

// elParentBox.append(newEl, newEl2)
// console.log(newEl)

const elInp = document.querySelector(".js-inp");

elInp.addEventListener("change", function(evt){
    let value = evt.target.value;
    let newEl = document.createElement(value);
    newEl.textContent = `Example ${value}`;
    elParentBox.append(newEl)
})

// Element yaratish (textContent)
// FizzBuzz