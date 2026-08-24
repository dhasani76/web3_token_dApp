import Principal "mo:base/Principal";
import HashMap "mo:base/HashMap";
import Debug "mo:base/Debug";
import Iter "mo:base/Iter";
import Bool "mo:base/Bool";

actor Token {
    let owner: Principal = Principal.fromText("kwphx-xhb4n-sknju-mgnl5-dbuor-n2rvi-x5fe5-nxyz7-aqmbb-b6qxf-oae");
    let totalSupply: Nat = 1000000000;
    let symbol: Text = "FRLX";
    let name: Text = "FronLex";
    let faucetAmount: Nat = 10000;

    private stable var balanceEntries: [(Principal, Nat)] = [];
    private stable var claimedEntries: [(Principal, Bool)] = [];

    private var balances = HashMap.HashMap<Principal, Nat>(1, Principal.equal, Principal.hash);
    private var claimedPrincipals = HashMap.HashMap<Principal, Bool>(1, Principal.equal, Principal.hash);

    if (balances.size() < 1) {
        balances.put(owner, totalSupply);
    };

    public query func balanceOf(who: Principal): async Nat {
        switch (balances.get(who)) {
            case (?result) { return result; };
            case null { return 0; };
        };
    };

    public query func getSymbol(): async Text {
        return symbol;
    };

    public query func getName(): async Text {
        return name;
    };

    public query func getTotalSupply(): async Nat {
        return totalSupply;
    };

    public query func hasClaimed(who: Principal): async Bool {
        switch (claimedPrincipals.get(who)) {
            case (?claimed) { return claimed; };
            case null { return false; };
        };
    };

    public shared(msg) func payOut(): async Text {
        switch (claimedPrincipals.get(msg.caller)) {
            case (?true) {
                return "You have already claimed your free tokens!";
            };
            case _ {
                let ownerBalance = switch (balances.get(owner)) {
                    case (?b) { b };
                    case null { 0 };
                };
                if (ownerBalance >= faucetAmount) {
                    balances.put(owner, ownerBalance - faucetAmount);
                    let callerBalance = switch (balances.get(msg.caller)) {
                        case (?b) { b };
                        case null { 0 };
                    };
                    balances.put(msg.caller, callerBalance + faucetAmount);
                    claimedPrincipals.put(msg.caller, true);
                    return "Success: 10,000 FRLX claimed!";
                } else {
                    return "Faucet pool depleted";
                };
            };
        };
    };

    public shared(msg) func transfer(to: Principal, amount: Nat): async Text {
        if (amount == 0) {
            return "Amount must be greater than 0";
        };

        let fromBalance = switch (balances.get(msg.caller)) {
            case (?b) { b };
            case null { 0 };
        };

        if (fromBalance >= amount) {
            balances.put(msg.caller, fromBalance - amount);
            let toBalance = switch (balances.get(to)) {
                case (?b) { b };
                case null { 0 };
            };
            balances.put(to, toBalance + amount);
            return "Success";
        } else {
            return "Insufficient balance";
        };
    };

    system func preupgrade() {
        balanceEntries := Iter.toArray(balances.entries());
        claimedEntries := Iter.toArray(claimedPrincipals.entries());
    };

    system func postupgrade() {
        balances := HashMap.HashMap<Principal, Nat>(balanceEntries.size(), Principal.equal, Principal.hash);
        for ((key, value) in balanceEntries.vals()) {
            balances.put(key, value);
        };
        claimedPrincipals := HashMap.HashMap<Principal, Bool>(claimedEntries.size(), Principal.equal, Principal.hash);
        for ((key, value) in claimedEntries.vals()) {
            claimedPrincipals.put(key, value);
        };
        if (balances.size() < 1) {
            balances.put(owner, totalSupply);
        };
    };
};