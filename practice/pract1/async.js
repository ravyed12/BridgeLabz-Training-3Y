// let a =new Promise((rsolve,reject)=>{
//      let s=true;
//      if(s){
//         resolve("function has been done ")
//      }
//      else{
//         reject("funtion has not been done")
//      }
// })
//     function getdata(data){
//         console.log("funtion output",data);

//     }
//     a.then((value)=>{
//         getdata(value)
//     }).catch((err)=>console.log(err))

//try catch

// console.log("start");
// setTimeout(()=>{
//     console.log("setimeout funtion");

// },0)
// let count=0
// setInterval(()=>{
//     console.log(count++)
// },2000)
// console.log("end");


// let c=newPromise((resolve,reject)=>{
//     setTimeout(()=>{
//         resolve("this is the fuxntion")
//         },4000)
// })
// let d=new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         reject("this is the functions")
//     },4000)
// })
// Promise.all


async function abc(){
    try{
        let res=await fetch("https:/jsonplaceholder.typicode.com/comments")
        let image=await fetch("https:/jsonplaceholder.typicode.com/photos")
        let imgdata=await img.json()
        console.log(" data",data);
        console.log("img data",imgdata);
        /// thumbnailURL: 'https;//picsum.photos/seed/85/150'
    }
    catch(error){
        console.log(error);
    }
}