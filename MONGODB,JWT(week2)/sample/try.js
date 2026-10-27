const arr=[1,2,7,4,7,7,9,8,7,6,5,7];
const target=7;

function test(arr,target){
let i=0
let j=arr.length -1

while(i<j){
    if(arr[i]===target && arr[j] !== target){
        
        let temp=arr[i];
        arr[j]=arr[i]
        arr[i]=temp
        i++
        j--
    }else if(arr[i] !== target){
        i++
    }else if (arr[j]===target){
        j--
    }
}
console.log(arr,"this is array .")
}

test(arr,target)


// Time Complaxity=o(n)
// Space Compaxity=o(1)