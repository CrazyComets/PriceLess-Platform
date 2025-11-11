module counter::counter {
    use sui::object;
    use sui::transfer;
    use sui::tx_context::{TxContext, sender};

    const EInvalidValue: u64 = 0;

    public struct Counter has key, store {
        id: object::UID,
        value: u64,
    }

    /// Create a new Counter object with initial value 0
    public entry fun new(ctx: &mut TxContext) {
        let counter = Counter {
            id: object::new(ctx),
            value: 0,
        };
        transfer::transfer(counter, sender(ctx));
    }

    /// Add a specified amount to the counter's value
    public entry fun add_value(counter: &mut Counter, amount: u64) {
        assert!(amount > 0, EInvalidValue);
        counter.value = counter.value + amount;
    }

    //Return the current value of the counter
    public fun get(counter: &Counter): u64 {
        counter.value
    }
}
