import PasswordStrength from "./PasswordStrength";
import {useRef, useState} from "react";


const PasswordForm = () => {
    const [password, setPassword] = useState('password');
    const ref = useRef();

    function onResetInput(e) {
       ref.current.type = 'password';
    }

    function onReveal(e) {
        ref.current.type = 'text';
    }

    return (
        <div>
            <form onSubmit={(e) => e.preventDefault()} >
                <p>
                    <input name="password" type="password" value="password"  ref={ref} />
                </p>
                <button onClick={onReveal}>reveal password</button>
                <button onClick={onResetInput}>reset input</button>
                <PasswordStrength password={ref.current.value} />
            </form>
        </div>
    );
}

export default PasswordForm;
