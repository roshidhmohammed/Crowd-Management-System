import Login from '../components/Login'

const LoginLayout = () => {
  return (
    <div
      className="flex min-h-screen w-full items-center justify-center bg-cover bg-center bg-no-repeat px-6 py-10"
      style={{
        backgroundImage:
          "linear-gradient(rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.42)), url('/backgroundImages/login1.png')",
      }}
    >
      <div className="grid w-full max-w-5xl grid-cols-1 items-center gap-10 md:grid-cols-2">
        <h1 className="text-3xl font-bold leading-tight text-white md:text-4xl">
          Welcome to the
          <br />
          Crowd Management System
        </h1>
        <div className="flex justify-center md:justify-end">
          <Login />
        </div>
      </div>
    </div>
  )
}

export default LoginLayout