import { Observable } from "rxjs";
import { BaseApi } from "./base-api";

export class BaseEndpoint extends BaseApi{
    baseEndpoint;

    constructor(endpoint: string) {
        super();
        this.baseEndpoint = endpoint;
    }

    getAll(): Observable<any>{
        return this.http.get(`http://localhost:3000${this.baseEndpoint}`)
    }
}