export type LoginResponse = {
    access_token: string;
    token_type: string;
    user: ApiUserResponse;
};
export type ApiUserResponse = {
    id: string;
    name: string;
    email: string;
    created_at: string;
    updated_at: string;
}

export type RegisterResponse = {
    access_token: string;
    token_type: string;
    user: ApiUserResponse;
}