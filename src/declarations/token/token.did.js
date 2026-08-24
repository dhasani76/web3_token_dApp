export const idlFactory = ({ IDL }) => {
  return IDL.Service({
    'balanceOf' : IDL.Func([IDL.Principal], [IDL.Nat], ['query']),
    'getName' : IDL.Func([], [IDL.Text], ['query']),
    'getSymbol' : IDL.Func([], [IDL.Text], ['query']),
    'getTotalSupply' : IDL.Func([], [IDL.Nat], ['query']),
    'hasClaimed' : IDL.Func([IDL.Principal], [IDL.Bool], ['query']),
    'payOut' : IDL.Func([], [IDL.Text], []),
    'transfer' : IDL.Func([IDL.Principal, IDL.Nat], [IDL.Text], []),
  });
};
export const init = ({ IDL }) => { return []; };
