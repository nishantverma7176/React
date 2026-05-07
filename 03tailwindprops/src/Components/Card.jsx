import React from 'react'
function Card({username="RIT", place="Roorkee"}) {
    console.log(username);
    return (
        <> 
            <div class="flex flex-col items-center gap-6 p-7 md:flex-row md:gap-8 rounded-2xl">
              <div>
                <img class="size-48 shadow-xl rounded-md" alt="" src="/src/img/cover.png" />
              </div>
              <div class="flex items-center md:items-start">
                <span class="text-2xl font-medium">{username}</span>
                <span>.............   </span>
                <span class="text-2xl font-medium">{place}</span>
              </div>
            </div>
        </>
        
    )
}

export default Card
