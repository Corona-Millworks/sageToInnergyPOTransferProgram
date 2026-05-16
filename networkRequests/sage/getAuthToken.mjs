import 'dotenv/config';





export default async function getAuthToken() {
    const { SAGE_AUTH_TOKEN_URL, SAGE_CLIENT_ID, SAGE_CLIENT_SECRET, SAGE_AUTH_SCOPE }=process.env;


    const formdata = new FormData();
    formdata.append("client_id", SAGE_CLIENT_ID);
    formdata.append("client_secret", SAGE_CLIENT_SECRET);
    formdata.append("scope", SAGE_AUTH_SCOPE);
    formdata.append("grant_type", "client_credentials");

    const requestOptions = {
        method: "POST",
        body: formdata,
        redirect: "follow"
    };

    try {
        const response = await fetch(SAGE_AUTH_TOKEN_URL, requestOptions)
        const data = await response.json()
        return `Bearer ${data.access_token}`;
    } catch (error) {
        console.error(`Could not retreive access token: ${error}`);
    }
}


