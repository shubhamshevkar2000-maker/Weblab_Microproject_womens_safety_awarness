<script>
        function searchPage() {
            let input = document.getElementById('searchInput');
            let filter = input.value.toUpperCase();
            let container = document.getElementById('contentToSearch');
           
            let elements = container.querySelectorAll('h3, p');

            elements.forEach(function(element) {
                let textValue = element.textContent || element.innerText;
                
                if (textValue.toUpperCase().indexOf(filter)>-1) {
                    element.style.display = ""; 
                } else {
                    element.style.display = "none"; 
                }
            });
    }
</script>