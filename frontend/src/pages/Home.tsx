import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h2>Pick a problem</h2>
      <ul>
        <li><Link to="/two-sum">Two Sum</Link></li>
        <li><Link to="/three-sum">Three Sum</Link></li>
      </ul>
    </div>
  )
}
