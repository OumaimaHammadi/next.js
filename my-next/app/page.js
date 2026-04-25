import Image from 'next/image'
import styles from './page.module.css'
import Link from 'next/link'

export default function Home() {
  return (
    <div className='main-div'>
      <h1> Hello world </h1>
      <Link href="posts">Go to Posts Page</Link>
       <Link href="article">
        <h2>
        Go to Articles Page

        </h2>
        </Link>


    </div>

    
  )
}
