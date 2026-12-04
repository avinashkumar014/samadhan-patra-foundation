import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function NotFound(){return <main className="not-found"><span>404</span><h1>This path could not be found.</h1><p>Return to the foundation's homepage to continue exploring.</p><Link className="button button--green" to="/"><ArrowLeft size={17}/>Back to Home</Link></main>}
