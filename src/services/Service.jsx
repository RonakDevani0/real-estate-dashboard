import axios from "axios";

const baseURL = "http://localhost:5000/api/";

let headcer = new Headers();
headcer.append("Content-Type", "application/json");

export const getTree = {

    //work package tree
    list : () => {
        return axios.get(`${baseURL}package-tree`);
    }
}