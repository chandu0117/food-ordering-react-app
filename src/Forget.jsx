import React from 'react'

const Forget = () => {
  return (
    <div className='forgetForm'>
        <form action="">
            <label htmlFor="">Enter your email to reset password:</label><br />
            <input type="email" name="email" id="" required /><br />
            <input type="submit" value="Reset Password" />
        </form>
    </div>
  )
}

export default Forget