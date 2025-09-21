const db = require("../db");
const lib = require("../lib");
const mail = require("../mail");

describe("absolute", () => {
  it("should return a positive number if number is positive", () => {
    const result = lib.absolute(2);
    expect(result).toBe(2);
  });
  it("should return a positive number if number is negative", () => {
    const result = lib.absolute(-2);
    expect(result).toBe(2);
  });
  it("should return zero if number is zero", () => {
    const result = lib.absolute(0);
    expect(result).toBe(0);
  });
});

describe("greet", () => {
  it("should return the string 'Welcome name' with name being the name in the parameter", () => {
    const result = lib.greet("Juan");
    expect(result).toMatch(/Juan/);
  });
});

describe("getCurrencies", () => {
  it("shold return an array containing the strings 'USD' 'AUD' 'EUR'", () => {
    const result = lib.getCurrencies();
    expect(result).toContain("USD");
    expect(result).toContain("AUD");
    expect(result).toContain("EUR");
  });
});

describe("getProduct", () => {
  it("should return an object with two properties id: parameter and price:10", () => {
    const desiredProduct = {
      id: 1,
      price: 10,
    };
    const result = lib.getProduct(1);
    expect(result).toMatchObject(desiredProduct);
  });
});

describe("registerUser", () => {
  it("should throw if username is falsy", () => {
    const cases = [null, NaN, "", undefined, 0, false];
    cases.forEach((a) => {
      expect(() => {
        lib.registerUser(a);
      }).toThrow();
    });
  });

  it("should return an object with two properties, id and username, with username being equal to the parameter", () => {
    const desiredRegesterdUser = {
      id: new Date().getTime(),
      username: "Juan",
    };
    const result = lib.registerUser("Juan");
    expect(result).toMatchObject(desiredRegesterdUser);
  });
});

describe("applyDiscount", () => {
  it("should apply a 10% discount if cusomer has more than 10 points", () => {
    db.getCustomerSync = function (customerId) {
      console.log("Fake reading customer...");
      return { id: customerId, points: 11 };
    };
    const order = { id: 1, totalPrice: 10 };
    lib.applyDiscount(order);
    expect(order.totalPrice).toBe(9);
  });
});

describe("notifyCustomer", ()=> {
    it("should send an email to cusomer", ()=> {
        //can reqrite function to return anything
        db.getCustomerSync = jest.fn().mockReturnValue({ email: 'a' })
        //can tell if mail.send has been called, and check all arguments passed to this function
        mail.send = jest.fn();

        lib.notifyCustomer({ customerId: 1 });

        expect(mail.send).toHaveBeenCalled();
    })
})
