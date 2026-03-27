function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">
          <span className="title-icon">🐱</span>
          Cat Dance Party
          <span className="title-icon">🎵</span>
        </h1>
        <p className="subtitle">Click the button to make the cat dance!</p>
      </header>
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>Made with ❤️ and React</p>
      </footer>
    </div>
  );
}

export default Layout;
