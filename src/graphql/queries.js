import { gql } from '@apollo/client';

export const GET_ACCOUNTS = gql`
  query GetAccounts {
    allComptes {
      id
      solde
      dateCreation
      type
    }
  }
`;

export const GET_ACCOUNT_DETAILS = gql`
  query GetAccountDetails($id: ID) {
    compteById(id: $id) {
      id
      solde
      dateCreation
      type
    }
  }
`;

export const GET_TOTAL_SOLDE = gql`
    query GetTotalSolde {
        totalSolde {
            count
            sum
            average
        }
    }
`;
