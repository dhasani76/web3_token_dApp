import type { Principal } from '@dfinity/principal';
export interface _SERVICE {
  'balanceOf' : (arg_0: Principal) => Promise<bigint>,
  'getName' : () => Promise<string>,
  'getSymbol' : () => Promise<string>,
  'getTotalSupply' : () => Promise<bigint>,
  'hasClaimed' : (arg_0: Principal) => Promise<boolean>,
  'payOut' : () => Promise<string>,
  'transfer' : (arg_0: Principal, arg_1: bigint) => Promise<string>,
}
