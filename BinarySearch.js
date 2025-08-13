const arr = [1, 5, 7, 10, 15, 30];
function binarySearch(arr){
    let l=0, h=arr.length-1;
    const target = 1;
    while(l<=h){
        let mid = Math.floor((l+h)/2);
        if (arr[mid]===target){
            return arr[mid];
        }else if (arr[mid] < target){
            l = mid+1;
        }else{
            h = mid-1;
        }
    }
    
}
console.log("Found : ", binarySearch(arr));