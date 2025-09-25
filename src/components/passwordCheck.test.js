import passwordCheck, {calculatePoints} from "./passwordCheck";

describe('passwordChecker', () => {
    it('should be weak password',  () => {
        expect(passwordCheck('aaaA')).toEqual('weak');
        expect(passwordCheck('aaa#')).toEqual('weak');
    })
    it('should be medium password',  () => {
        expect(passwordCheck('password123!')).toEqual('medium');
    })
    it('should be strong password',  () => {
        expect(passwordCheck('Super#Password!1')).toEqual('strong');
    })
});

describe('calculatePoints', () => {
    it('should add 2 with lowercase and length',  () => {
        expect(calculatePoints('aaaaaaaa')).toEqual(2);
    })
    it('should add with with uppercase',  () => {
        expect(calculatePoints('A')).toEqual(1);
    })
    it('should add with with lowercase',  () => {
        expect(calculatePoints('a')).toEqual(1);
    })
    it('should add 1 with number',  () => {
        expect(calculatePoints('3')).toEqual(1);
    })
    it('should add with special character',  () => {
        expect(calculatePoints('#')).toEqual(1);
    })




});
