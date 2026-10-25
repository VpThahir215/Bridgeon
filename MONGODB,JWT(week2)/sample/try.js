const arr=[1,2,7,4,7,7,9,8,7,6,5,7];
const target=7;

function test(arr,target){
for(let i=0;i<arr.length;i++){
    for(let j=arr.length-1;j>=0;j--){
        if(arr[i] ===target){
         if(arr[j]!==target){
              arr[i],arr[j]=arr[j],arr[i]
         }
        }
    }
}
console.log(arr)
}

test(arr,target)