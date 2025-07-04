function filter() {
  // Declare variables
  var input, filter, list, span, a, i, txtValue;
  input = document.getElementById('serverName');
  filter = input.value.toUpperCase();
  list = document.getElementById("list");
  span = list.getElementsByTagName('span');

  // Loop through all list items, and hide those who don't match the search query
  for (i = 0; i < span.length; i++) {
    txtValue = span[i].textContent || span[i].innerText;
    if (txtValue.toUpperCase().indexOf(filter) > -1) {
      span[i].style.display = "";
    } else {
      span[i].style.display = "none";
    }
  }
}

$(document).ready( function () {
    //$.noConflict();

    async function myFunction() {
        var serversText = await fetch("servers.json?2025-07-04");
        var servers = await serversText.json();
        var listNode = document.getElementById("list");

        for (let serverName in servers) {
            let ipv6 = servers[serverName];
            
            var serverNode = document.createElement("span")
            serverNode.innerText = serverName;
            serverNode.classList.add("badge", "rounded-pill");
            serverNode.style.margin = "6px";            

            if (ipv6)
                serverNode.classList.add("text-bg-success");
            else
                serverNode.classList.add("text-bg-danger");

            listNode.appendChild(serverNode);
        }
    }

    myFunction();
} );