export default function ShoxArticlePage(props){
    console.log(props)

    return(
        <>
          <h1>Salut Title </h1>
        <h2>{props.params.title}</h2>
        </>
      

    )
}