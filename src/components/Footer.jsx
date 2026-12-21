const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>&copy; {year} Open-Farming. Released under the <a href="LICENSE">AGPL-3.0 license</a>.</p>
      </div>
    </footer>
  )
}

export default Footer
