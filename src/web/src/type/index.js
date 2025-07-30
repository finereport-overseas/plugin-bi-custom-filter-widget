export interface ReqResult<T = any> {
    code: string;
    data: T;
    detailErrorMsg: null | any;
    errorCode: null | string;
    errorMsg: null | string;
    message: string;
    success: boolean;
}
