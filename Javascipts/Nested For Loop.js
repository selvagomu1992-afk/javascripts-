//Nested For Loop

let nums=[];
for(let i=0; i<3; i++)
    {
        nums.push([]);//nums[0]
        for(let j=0;j<3;j++)
        {
            nums[i].push(j);//num[0]={0,1,2,3}
        }
    }
    console.log(nums);
    console.table(nums);