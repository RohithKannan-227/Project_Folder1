var task = document.getElementById("inputbar")

        function display(num){
           
            task.value+=num;
        }

        function calculate(){
            task.value = eval(task.value);
        }

        function clearsedfg() {
            task.value = "";
        }