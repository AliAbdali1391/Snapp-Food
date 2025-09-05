let pasta = 0

async function fetchData() {
    try {
        let response = await fetch("main.json", {
            method: "get"
        }

        )
        let data = await response.json()

        data.forEach((item, index) => {
            if (index == 0) {
                document.getElementById("name1").innerText = item.Name;
                document.getElementById("in1").innerText = item.Ingredients;
                document.getElementById("cost1").innerText = item.Cost;
            }else if (index == 1) {
                document.getElementById("name2").innerText = item.Name;
                document.getElementById("in2").innerText = item.Ingredients;
                document.getElementById("cost2").innerText = item.Cost;
            }else if (index == 2) {
                document.getElementById("name3").innerText = item.Name;
                document.getElementById("in3").innerText = item.Ingredients;
                document.getElementById("cost3").innerText = item.Cost;
            }else if (index == 3) {
                document.getElementById("name4").innerText = item.Name;
                document.getElementById("in4").innerText = item.Ingredients;
                document.getElementById("cost4").innerText = item.Cost;
            }
        });

    } catch (error) {
        console.log(error);

    }
    finally {
        console.log("fetch data is over");

    }
}

fetchData();

function Pasta() {
    pasta++;
}