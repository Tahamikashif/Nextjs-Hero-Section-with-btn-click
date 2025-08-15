export default async function Home (){

    const url = await fetch('https://fakestoreapi.com/products/')
    const data = await  url.json()
    console.log(data)

return(

<div>

  {data.map((item:any,index:any) => (

<div key={index.id}>

{item.title}
{item.description}

</div>




  ))}
</div>


)


}