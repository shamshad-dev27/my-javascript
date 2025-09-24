// let arrow=()=>{
//     console.log("hello");
    
// }
// arrow()
// let arr=()=> 2+3
// console.log(arr());
// let arr2=()=>({name:"sham"})
// console.log(arr2());
// Named IIFE
// (function print(){
//     console.log("IIFE");
    
// })()
(function(){
    console.log("IIFE2");
    
})();
console.log((()=> "hello"
)());
((name)=>{
    console.log(name);
    
}
)("hitesh")