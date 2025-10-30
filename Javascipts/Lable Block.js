// Lable In Block

let Room=[
    ["Ram","Sam","Siva",],
    ["Kumar","Samy","Aravinth","Dube"],
    ["Rajesh","Kannan","Murugan","Selva"],
];

for(let group of Room)
    {
       inner: 
        for(let member of group)
        {
            if(member.startsWith('S'))
                {
                    console.log("Found Start With : S,",member);
                    break inner;
                }
        }
    }
        
