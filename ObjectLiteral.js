const mykey=Symbol("key")
let myobj={
 name:"shamshad",
 age:20,
 email:"shamshadahmad@gmail.com",
 "full name":"shamshad Ahmad",
 [mykey]:"mykey1"
}
// console.log(myobj.email);
// console.log(myobj["email"]);
// console.log(myobj["full name"]);
// console.log(myobj[mykey]);

// Object.freeze(myobj)
myobj.greetingTwo=function(){
    console.log(`Good morning ${this.name}`)
}
// console.log(myobj.greetingTwo());
// console.log(myobj);
// console.log(Object.keys(myobj));
let obj2={
    a:1,
    b:2,
    c:5
}
// let obj3={...myobj,...obj2}
// console.log(obj3);
// let obj3=Object.assign({},myobj,obj2)
// console.log(obj3);
let obj3={myobj,obj2}
console.log(obj3);
let arr=[
    aa1={
     a:1,
    b:2,
    c:5
    },
    aa2={
     a2:1,
    b2:2,
    c2:5
    }
]
