import PasswordStrength from "./PasswordStrength";


const PasswordForm = () => {
    return (
        <div>
            <form onSubmit={(e) => e.preventDefault()}>
                <p>
                    <input type="password" value="password" />
                </p>
                <button >reveal password</button>
                <button >reset input</button>
            </form>
            <PasswordStrength/>
        </div>
    );
}

export default PasswordForm;
