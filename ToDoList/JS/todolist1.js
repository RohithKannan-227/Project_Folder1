function add(){
            var task = document.getElementById("inputtask").value;
            if(task.trim() !== ""){
                var but = document.createElement("button");
                var li = document.createElement("li");

                li.textContent=task;
                but.textContent="Delet"

                but.addEventListener("click", function(){li.remove(); but.remove()})


                document.getElementById("unorder").appendChild(li)
                document.getElementById("unorder").appendChild(but)

                but.style.backgroundColor="red";
                but.style.color="white";
                but.style.border="none";


                li.style.fontSize="30px"


                document.getElementById("inputtask").value="";


                 li.addEventListener("click", function(){
               if( li.style.textDecoration!="line-through"){
                li.style.textDecoration="line-through";
                li.style.color="light-black"
               }
               else{
                li.style.textDecoration="none";
               }
            })

            }
            else{
                document.getElementById("inputtask").textContent="Enter Your Task"
                alert("The Task Feild Is Empty You Have To Enter Your Task")
            }

           
        }