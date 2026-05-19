products = [];

fetch("https://dummyjson.com/products/category/vehicle?limit=0")
  .then((response) => response.json())

  .then(function (data) {
    console.log(data);
    products = data.products;
    console.log(products);

    let productsArray = products.map(function (values) {
      return `
      <div class="group bg-white rounded-2xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300 flex flex-col">
            <div class="relative h-48 overflow-hidden bg-slate-100"> 
                <img 
                    src="${values.thumbnail}" 
                   
                    class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    
                />
                <div class="absolute top-3 right-3">
                    <span class="bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-slate-700 shadow-sm">
                        ${values.brand}
                    </span>
                </div>
            </div>
            
            <div class="p-5 flex-1 flex flex-col">
                <div class="mb-2">
                    <h3 class=" text-slate-900 text-[12px] leading-tight group-hover:text-gray-600 transition-colors">
                        ${values.description}
                    </h3>
                </div>

                

                <div class="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div class="text-2xl font-bold text-brown-300">
                        $${values.price.toLocaleString()}
                    </div>
                    
                </div>
            </div>
        </div>
    `;
    });

    document.getElementById("displayer").innerHTML = productsArray.join("");
  })
.catch(function(error){
    console.log(error);
})
.finally(function(){
    console.log("Fetching completed");
    
})