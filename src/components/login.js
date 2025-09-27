// import logo1 from '../img/logo1.png';
import React, { useEffect } from 'react';
import '../css/login.css'; 

function Login() {
    useEffect(() => {
        document.title = 'Login'; // Đặt tiêu đề thành "Login"
    }, []);
    return (
        <div className='login'>
            <div className='login-logo'>
                <img src="../img/logo1.png" alt='logo' className='img-logo' />
                <h1 className='title'>X ARENA</h1> 
            </div>
            <form className='login-form'>
                <div className='form-group'>
                    <input type='text' id='username' className='form-input' placeholder='Tên đăng nhập' />
                </div>
                <div className='form-group'>
                    <input type='password' id='password' className='form-input' placeholder='Nhập mật khẩu' />
                </div>
                <div className='form-group checkbox-group'>
                    <input type='checkbox' id='remember' className='checkbox' />
                    <label htmlFor='remember'>Nhớ mật khẩu</label>
                </div>
                <button type='submit' className='login-button'>ĐĂNG NHẬP</button>

            </form>
            {/* <div className='register-link'>
                <p>Chưa có tài khoản? <a href='#'>Đăng ký</a></p>
                <p><a href='#'>Quên mật khẩu</a></p>
            </div> */}
        </div>
    );
}

export default Login;