import passwordCheck from "./passwordCheck";

const PasswordStrength = ({password}) => {
    const check = passwordCheck(password);
    const passwordState = {
        weak: {
            color: 'red',
            text: 'Weak Password',
        },
        medium: {
            color: 'orange',
            text: 'Password Medium',
        },
        strong: {
            color: 'green',
            text: 'Strong Password',
        }
    }
    return (<div>
        <div style={{height: 70, padding:50,margin:10, backgroundColor: passwordState[check].color }}>
            <p> {passwordState[check].text} </p>
        </div>
    </div>)
}

export default PasswordStrength;
