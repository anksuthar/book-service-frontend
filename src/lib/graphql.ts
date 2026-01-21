export const LOGIN_MUTATION = `
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      id
      name
      role
    }
  }
`;

export const REGISTER_MUTATION = `
  mutation Register(
    $name: String!
    $email: String!
    $password: String!
    $role: String!
  ) {
    register(
      name: $name
      email: $email
      password: $password
      role: $role
    ) {
      id
      role
    }
  }
`;
