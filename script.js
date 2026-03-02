var inventory = [
    {
        "coffeeImage": "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=1000&auto=format&fit=crop",
        "coffeeName": "Midnight Velvet Latte",
        "ingredients": ["Double Espresso", "Oat Milk", "Activated Charcoal", "Honey"],
        "description": "A smooth, dark-hued latte with a hint of natural sweetness and a creamy finish.",
        "price": 650
    },
    {
        "coffeeImage": "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1000&auto=format&fit=crop",
        "coffeeName": "Golden Caramel Macchiato",
        "ingredients": ["Espresso", "Steamed Milk", "Vanilla Bean Syrup", "Salted Caramel Drizzle"],
        "description": "Layers of velvety milk and bold espresso, topped with a signature caramel crosshatch.",
        "price": 575
    },
    {
        "coffeeImage": "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1000&auto=format&fit=crop",
        "coffeeName": "Rustic Flat White",
        "ingredients": ["Ristretto Shots", "Microfoam Milk"],
        "description": "For the purists: a high-concentration espresso cut with a thin layer of silky microfoam.",
        "price": 425
    }
]

var allData = document.querySelector('.all-data')
var form = document.querySelector('form')

var editIndex = -1;

function printData() {
    var sum = ''
    inventory.forEach(function (elem, idx) {
        sum += `<div class="coffee">
                <img src="${elem.coffeeImage}"
                    alt="">
                <div class="details">
                    <h3>${elem.coffeeName} </h3>
                    <h4>${elem.ingredients}</h5>
                    <h6>${elem.description}</h6>
                    <h5>₹${elem.price}</h5>
                    <div class="buttons">
                        <button class="${idx}">Edit</button>
                        <button class="${idx}">Remove</button>
                    </div>
                </div>
            </div>`
    })
    allData.innerHTML = sum
}
printData()

form.addEventListener('submit', function (e) {
    e.preventDefault()
    var addCoffee = {
        coffeeImage: form.childNodes[1].value,
        coffeeName: form.childNodes[3].value,
        ingredients: form.childNodes[5].value,
        description: form.childNodes[7].value,
        price: form.childNodes[9].value,
    }
    document.querySelectorAll('form input').forEach(function (elem) {
        elem.value = ''
    })
    // form.reset() this can be also used
    if (editIndex === -1) {
        inventory.push(addCoffee)
    } else {
        inventory[editIndex] = addCoffee
        editIndex = -1
    }
    printData()
})

allData.addEventListener('click', function (dets) {
    if (dets.target.className && dets.target.innerHTML == 'Remove') {
        inventory.splice(Number(dets.target.className), 1)
    }
    if (dets.target.className && dets.target.innerHTML == 'Edit') {
        editIndex = Number(dets.target.className)
        var item = inventory[editIndex]
        form.childNodes[1].value = item.coffeeImage
        form.childNodes[3].value = item.coffeeName
        form.childNodes[5].value = item.ingredients
        form.childNodes[7].value = item.description
        form.childNodes[9].value = item.price

    }
    printData()
})

