console.log("AAAAAA");

const myPromise=new Promise ((resolve,reject)=>{
     console.log("BBBBBB");
     resolve("CCCC")
     

})
myPromise.then((result)=>{
    console.log(result);
    
})
console.log("DDDDDDDDD");
