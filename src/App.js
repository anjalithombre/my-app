export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <nav className="max-w-5xl mx-auto flex justify-between items-center p-4">
          <h1 className="text-2xl font-bold text-indigo-600">Anjali Thombre</h1>
          <div className="space-x-6">
            <a href="#about" className="hover:text-indigo-600">About</a>
            <a href="#skills" className="hover:text-indigo-600">Skills</a>
            <a href="#experience" className="hover:text-indigo-600">Experience</a>
            <a href="#contact" className="hover:text-indigo-600">Contact</a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-20 bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
        <h2 className="text-4xl font-bold">Hi, I'm Anjali 👩‍💻</h2>
        <p className="mt-4 text-lg">Web Developer | AI/ML Enthusiast | IT Student</p>
        <a
          href="#contact"
          className="mt-6 inline-block px-6 py-2 bg-white text-indigo-600 font-semibold rounded-full shadow hover:bg-gray-100"
        >
          Get in Touch
        </a>
      </section>

      {/* About */}
      <section id="about" className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold mb-6 text-indigo-600">About Me</h3>
        <p>
          I am an organised, efficient and hard working person, currently pursuing my B.Tech in
          Information Technology (3rd Year). I am always open to learning new ideas and implementing
          them effectively. With experience in Artificial Intelligence, Machine Learning, and Web
          Development, I aim to build innovative and impactful solutions.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="bg-gray-100 py-16">
        <div className="max-w-4xl mx-auto px-6">
          <h3 className="text-2xl font-bold mb-6 text-indigo-600">Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 text-center">
            {['C', 'C++', 'Python', 'MySQL', 'HTML', 'CSS', 'JavaScript'].map((skill) => (
              <div key={skill} className="p-4 bg-white shadow rounded-xl hover:shadow-md">
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="max-w-4xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-bold mb-6 text-indigo-600">Experience</h3>
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-md">
          <h4 className="font-semibold">Intern at Averixis Solution</h4>
          <p className="text-gray-600 text-sm">Artificial Intelligence & Machine Learning | Remote</p>
          <p className="mt-2">
            Worked as an intern gaining hands-on experience with AI and ML projects, exploring data
            analysis, model building, and real-world problem solving.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
          <p className="mb-4">Feel free to connect with me for collaborations or opportunities!</p>
          <p>Email: <a href="mailto:anjalithombre22@gmail.com" className="underline">anjalithombre22@gmail.com</a></p>
          <p className="mt-2">
            LinkedIn: <a href="https://www.linkedin.com/in/anjali-thombre" target="_blank" rel="noreferrer" className="underline">Anjali Thombre</a>
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-gray-300 text-center py-4">
        <p>© {new Date().getFullYear()} Anjali Thombre. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
     