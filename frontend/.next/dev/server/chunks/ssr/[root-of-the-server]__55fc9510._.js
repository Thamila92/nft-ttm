module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/app/contracts/TicketMarketplace.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v(JSON.parse("{\"_format\":\"hh-sol-artifact-1\",\"contractName\":\"TicketMarketplace\",\"sourceName\":\"contracts/TicketMarketplace.sol\",\"abi\":[{\"inputs\":[{\"internalType\":\"address\",\"name\":\"_ticketAddress\",\"type\":\"address\"},{\"internalType\":\"address\",\"name\":\"_loyaltyAddress\",\"type\":\"address\"}],\"stateMutability\":\"nonpayable\",\"type\":\"constructor\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"address\",\"name\":\"previousOwner\",\"type\":\"address\"},{\"indexed\":true,\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"OwnershipTransferred\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"tokenId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"price\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"seller\",\"type\":\"address\"}],\"name\":\"TicketListed\",\"type\":\"event\"},{\"anonymous\":false,\"inputs\":[{\"indexed\":true,\"internalType\":\"uint256\",\"name\":\"tokenId\",\"type\":\"uint256\"},{\"indexed\":false,\"internalType\":\"address\",\"name\":\"buyer\",\"type\":\"address\"},{\"indexed\":false,\"internalType\":\"uint256\",\"name\":\"price\",\"type\":\"uint256\"}],\"name\":\"TicketSold\",\"type\":\"event\"},{\"inputs\":[],\"name\":\"baseCommissionPercent\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"_eventId\",\"type\":\"uint256\"}],\"name\":\"buyInitialTicket\",\"outputs\":[],\"stateMutability\":\"payable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"_tokenId\",\"type\":\"uint256\"}],\"name\":\"buyResaleTicket\",\"outputs\":[],\"stateMutability\":\"payable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"_tokenId\",\"type\":\"uint256\"},{\"internalType\":\"uint256\",\"name\":\"_price\",\"type\":\"uint256\"}],\"name\":\"listTicketForResale\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"owner\",\"outputs\":[{\"internalType\":\"address\",\"name\":\"\",\"type\":\"address\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[],\"name\":\"renounceOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"uint256\",\"name\":\"\",\"type\":\"uint256\"}],\"name\":\"secondaryMarket\",\"outputs\":[{\"internalType\":\"uint256\",\"name\":\"price\",\"type\":\"uint256\"},{\"internalType\":\"address\",\"name\":\"seller\",\"type\":\"address\"},{\"internalType\":\"bool\",\"name\":\"isActive\",\"type\":\"bool\"}],\"stateMutability\":\"view\",\"type\":\"function\"},{\"inputs\":[{\"internalType\":\"address\",\"name\":\"newOwner\",\"type\":\"address\"}],\"name\":\"transferOwnership\",\"outputs\":[],\"stateMutability\":\"nonpayable\",\"type\":\"function\"}],\"bytecode\":\"0x6080604052600560035534801561001557600080fd5b506040516114dd3803806114dd8339818101604052810190610037919061020b565b6100536100486100dc60201b60201c565b6100e460201b60201c565b81600160006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555080600260006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff160217905550505061024b565b600033905090565b60008060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050816000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b600080fd5b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b60006101d8826101ad565b9050919050565b6101e8816101cd565b81146101f357600080fd5b50565b600081519050610205816101df565b92915050565b60008060408385031215610222576102216101a8565b5b6000610230858286016101f6565b9250506020610241858286016101f6565b9150509250929050565b6112838061025a6000396000f3fe60806040526004361061007b5760003560e01c80638da5cb5b1161004e5780638da5cb5b146100f857806393f4cfc114610123578063dc91bee214610162578063f2fde38b1461018d5761007b565b80631d9c5d5c146100805780632c8abf781461009c5780636053b0ef146100b8578063715018a6146100e1575b600080fd5b61009a60048036038101906100959190610b19565b6101b6565b005b6100b660048036038101906100b19190610b19565b61053f565b005b3480156100c457600080fd5b506100df60048036038101906100da9190610b46565b610632565b005b3480156100ed57600080fd5b506100f6610877565b005b34801561010457600080fd5b5061010d61088b565b60405161011a9190610bc7565b60405180910390f35b34801561012f57600080fd5b5061014a60048036038101906101459190610b19565b6108b4565b60405161015993929190610c0c565b60405180910390f35b34801561016e57600080fd5b5061017761090b565b6040516101849190610c43565b60405180910390f35b34801561019957600080fd5b506101b460048036038101906101af9190610c8a565b610911565b005b60006004600083815260200190815260200160002090508060010160149054906101000a900460ff1661021e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161021590610d14565b60405180910390fd5b8060000154341015610265576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161025c90610d80565b60405180910390fd5b60006064600354836000015461027b9190610dcf565b6102859190610e40565b9050600260009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166384203f4b8360010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff166040518263ffffffff1660e01b81526004016103069190610bc7565b602060405180830381865afa158015610323573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906103479190610e9d565b1561035c576002816103599190610e40565b90505b600081836000015461036e9190610eca565b905060008360010160146101000a81548160ff0219169083151502179055508260010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166108fc829081150290604051600060405180830381858888f193505050501580156103f7573d6000803e3d6000fd5b5061040061088b565b73ffffffffffffffffffffffffffffffffffffffff166108fc839081150290604051600060405180830381858888f19350505050158015610445573d6000803e3d6000fd5b50600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166323b872dd8460010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1633876040518463ffffffff1660e01b81526004016104c993929190610efe565b600060405180830381600087803b1580156104e357600080fd5b505af11580156104f7573d6000803e3d6000fd5b50505050837fbce6612c87f6b5711225ffc4b9f920148cd399de49ba10137fe0d3c531333841338560000154604051610531929190610f35565b60405180910390a250505050565b600067016345785d8a000090508034101561058f576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161058690610faa565b60405180910390fd5b600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166308e9bd26336040518263ffffffff1660e01b81526004016105ea9190610bc7565b6020604051808303816000875af1158015610609573d6000803e3d6000fd5b505050506040513d601f19601f8201168201806040525081019061062d9190610fdf565b505050565b3373ffffffffffffffffffffffffffffffffffffffff16600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16636352211e846040518263ffffffff1660e01b81526004016106a49190610c43565b602060405180830381865afa1580156106c1573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906106e59190611021565b73ffffffffffffffffffffffffffffffffffffffff161461073b576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016107329061109a565b60405180910390fd5b6000811161077e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161077590611106565b60405180910390fd5b60405180606001604052808281526020013373ffffffffffffffffffffffffffffffffffffffff16815260200160011515815250600460008481526020019081526020016000206000820151816000015560208201518160010160006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555060408201518160010160146101000a81548160ff021916908315150217905550905050817f5ddeb20641397a4006800e63273f4f75df6e6964e4456220df00032d3d160da7823360405161086b929190611126565b60405180910390a25050565b61087f610994565b6108896000610a12565b565b60008060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b60046020528060005260406000206000915090508060000154908060010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff16908060010160149054906101000a900460ff16905083565b60035481565b610919610994565b600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603610988576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161097f906111c1565b60405180910390fd5b61099181610a12565b50565b61099c610ad6565b73ffffffffffffffffffffffffffffffffffffffff166109ba61088b565b73ffffffffffffffffffffffffffffffffffffffff1614610a10576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610a079061122d565b60405180910390fd5b565b60008060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050816000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b600033905090565b600080fd5b6000819050919050565b610af681610ae3565b8114610b0157600080fd5b50565b600081359050610b1381610aed565b92915050565b600060208284031215610b2f57610b2e610ade565b5b6000610b3d84828501610b04565b91505092915050565b60008060408385031215610b5d57610b5c610ade565b5b6000610b6b85828601610b04565b9250506020610b7c85828601610b04565b9150509250929050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b6000610bb182610b86565b9050919050565b610bc181610ba6565b82525050565b6000602082019050610bdc6000830184610bb8565b92915050565b610beb81610ae3565b82525050565b60008115159050919050565b610c0681610bf1565b82525050565b6000606082019050610c216000830186610be2565b610c2e6020830185610bb8565b610c3b6040830184610bfd565b949350505050565b6000602082019050610c586000830184610be2565b92915050565b610c6781610ba6565b8114610c7257600080fd5b50565b600081359050610c8481610c5e565b92915050565b600060208284031215610ca057610c9f610ade565b5b6000610cae84828501610c75565b91505092915050565b600082825260208201905092915050565b7f43652062696c6c6574206e276573742070617320656e2076656e746500000000600082015250565b6000610cfe601c83610cb7565b9150610d0982610cc8565b602082019050919050565b60006020820190508181036000830152610d2d81610cf1565b9050919050565b7f5072697820696e737566666973616e7400000000000000000000000000000000600082015250565b6000610d6a601083610cb7565b9150610d7582610d34565b602082019050919050565b60006020820190508181036000830152610d9981610d5d565b9050919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601160045260246000fd5b6000610dda82610ae3565b9150610de583610ae3565b9250828202610df381610ae3565b91508282048414831517610e0a57610e09610da0565b5b5092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601260045260246000fd5b6000610e4b82610ae3565b9150610e5683610ae3565b925082610e6657610e65610e11565b5b828204905092915050565b610e7a81610bf1565b8114610e8557600080fd5b50565b600081519050610e9781610e71565b92915050565b600060208284031215610eb357610eb2610ade565b5b6000610ec184828501610e88565b91505092915050565b6000610ed582610ae3565b9150610ee083610ae3565b9250828203905081811115610ef857610ef7610da0565b5b92915050565b6000606082019050610f136000830186610bb8565b610f206020830185610bb8565b610f2d6040830184610be2565b949350505050565b6000604082019050610f4a6000830185610bb8565b610f576020830184610be2565b9392505050565b7f4d6f6e74616e7420696e737566666973616e7400000000000000000000000000600082015250565b6000610f94601383610cb7565b9150610f9f82610f5e565b602082019050919050565b60006020820190508181036000830152610fc381610f87565b9050919050565b600081519050610fd981610aed565b92915050565b600060208284031215610ff557610ff4610ade565b5b600061100384828501610fca565b91505092915050565b60008151905061101b81610c5e565b92915050565b60006020828403121561103757611036610ade565b5b60006110458482850161100c565b91505092915050565b7f566f7573206e276574657320706173206c652070726f70726965746169726500600082015250565b6000611084601f83610cb7565b915061108f8261104e565b602082019050919050565b600060208201905081810360008301526110b381611077565b9050919050565b7f4c65207072697820646f6974206574726520706f736974696600000000000000600082015250565b60006110f0601983610cb7565b91506110fb826110ba565b602082019050919050565b6000602082019050818103600083015261111f816110e3565b9050919050565b600060408201905061113b6000830185610be2565b6111486020830184610bb8565b9392505050565b7f4f776e61626c653a206e6577206f776e657220697320746865207a65726f206160008201527f6464726573730000000000000000000000000000000000000000000000000000602082015250565b60006111ab602683610cb7565b91506111b68261114f565b604082019050919050565b600060208201905081810360008301526111da8161119e565b9050919050565b7f4f776e61626c653a2063616c6c6572206973206e6f7420746865206f776e6572600082015250565b6000611217602083610cb7565b9150611222826111e1565b602082019050919050565b600060208201905081810360008301526112468161120a565b905091905056fea2646970667358221220f718130110c31c59aef372b0f64dbe5c2b6767e8dae86b1b7bbfd7dfc5ca9a9564736f6c634300081c0033\",\"deployedBytecode\":\"0x60806040526004361061007b5760003560e01c80638da5cb5b1161004e5780638da5cb5b146100f857806393f4cfc114610123578063dc91bee214610162578063f2fde38b1461018d5761007b565b80631d9c5d5c146100805780632c8abf781461009c5780636053b0ef146100b8578063715018a6146100e1575b600080fd5b61009a60048036038101906100959190610b19565b6101b6565b005b6100b660048036038101906100b19190610b19565b61053f565b005b3480156100c457600080fd5b506100df60048036038101906100da9190610b46565b610632565b005b3480156100ed57600080fd5b506100f6610877565b005b34801561010457600080fd5b5061010d61088b565b60405161011a9190610bc7565b60405180910390f35b34801561012f57600080fd5b5061014a60048036038101906101459190610b19565b6108b4565b60405161015993929190610c0c565b60405180910390f35b34801561016e57600080fd5b5061017761090b565b6040516101849190610c43565b60405180910390f35b34801561019957600080fd5b506101b460048036038101906101af9190610c8a565b610911565b005b60006004600083815260200190815260200160002090508060010160149054906101000a900460ff1661021e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161021590610d14565b60405180910390fd5b8060000154341015610265576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161025c90610d80565b60405180910390fd5b60006064600354836000015461027b9190610dcf565b6102859190610e40565b9050600260009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166384203f4b8360010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff166040518263ffffffff1660e01b81526004016103069190610bc7565b602060405180830381865afa158015610323573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906103479190610e9d565b1561035c576002816103599190610e40565b90505b600081836000015461036e9190610eca565b905060008360010160146101000a81548160ff0219169083151502179055508260010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166108fc829081150290604051600060405180830381858888f193505050501580156103f7573d6000803e3d6000fd5b5061040061088b565b73ffffffffffffffffffffffffffffffffffffffff166108fc839081150290604051600060405180830381858888f19350505050158015610445573d6000803e3d6000fd5b50600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166323b872dd8460010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1633876040518463ffffffff1660e01b81526004016104c993929190610efe565b600060405180830381600087803b1580156104e357600080fd5b505af11580156104f7573d6000803e3d6000fd5b50505050837fbce6612c87f6b5711225ffc4b9f920148cd399de49ba10137fe0d3c531333841338560000154604051610531929190610f35565b60405180910390a250505050565b600067016345785d8a000090508034101561058f576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161058690610faa565b60405180910390fd5b600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff166308e9bd26336040518263ffffffff1660e01b81526004016105ea9190610bc7565b6020604051808303816000875af1158015610609573d6000803e3d6000fd5b505050506040513d601f19601f8201168201806040525081019061062d9190610fdf565b505050565b3373ffffffffffffffffffffffffffffffffffffffff16600160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff1673ffffffffffffffffffffffffffffffffffffffff16636352211e846040518263ffffffff1660e01b81526004016106a49190610c43565b602060405180830381865afa1580156106c1573d6000803e3d6000fd5b505050506040513d601f19601f820116820180604052508101906106e59190611021565b73ffffffffffffffffffffffffffffffffffffffff161461073b576040517f08c379a00000000000000000000000000000000000000000000000000000000081526004016107329061109a565b60405180910390fd5b6000811161077e576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161077590611106565b60405180910390fd5b60405180606001604052808281526020013373ffffffffffffffffffffffffffffffffffffffff16815260200160011515815250600460008481526020019081526020016000206000820151816000015560208201518160010160006101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff16021790555060408201518160010160146101000a81548160ff021916908315150217905550905050817f5ddeb20641397a4006800e63273f4f75df6e6964e4456220df00032d3d160da7823360405161086b929190611126565b60405180910390a25050565b61087f610994565b6108896000610a12565b565b60008060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff16905090565b60046020528060005260406000206000915090508060000154908060010160009054906101000a900473ffffffffffffffffffffffffffffffffffffffff16908060010160149054906101000a900460ff16905083565b60035481565b610919610994565b600073ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff1603610988576040517f08c379a000000000000000000000000000000000000000000000000000000000815260040161097f906111c1565b60405180910390fd5b61099181610a12565b50565b61099c610ad6565b73ffffffffffffffffffffffffffffffffffffffff166109ba61088b565b73ffffffffffffffffffffffffffffffffffffffff1614610a10576040517f08c379a0000000000000000000000000000000000000000000000000000000008152600401610a079061122d565b60405180910390fd5b565b60008060009054906101000a900473ffffffffffffffffffffffffffffffffffffffff169050816000806101000a81548173ffffffffffffffffffffffffffffffffffffffff021916908373ffffffffffffffffffffffffffffffffffffffff1602179055508173ffffffffffffffffffffffffffffffffffffffff168173ffffffffffffffffffffffffffffffffffffffff167f8be0079c531659141344cd1fd0a4f28419497f9722a3daafe3b4186f6b6457e060405160405180910390a35050565b600033905090565b600080fd5b6000819050919050565b610af681610ae3565b8114610b0157600080fd5b50565b600081359050610b1381610aed565b92915050565b600060208284031215610b2f57610b2e610ade565b5b6000610b3d84828501610b04565b91505092915050565b60008060408385031215610b5d57610b5c610ade565b5b6000610b6b85828601610b04565b9250506020610b7c85828601610b04565b9150509250929050565b600073ffffffffffffffffffffffffffffffffffffffff82169050919050565b6000610bb182610b86565b9050919050565b610bc181610ba6565b82525050565b6000602082019050610bdc6000830184610bb8565b92915050565b610beb81610ae3565b82525050565b60008115159050919050565b610c0681610bf1565b82525050565b6000606082019050610c216000830186610be2565b610c2e6020830185610bb8565b610c3b6040830184610bfd565b949350505050565b6000602082019050610c586000830184610be2565b92915050565b610c6781610ba6565b8114610c7257600080fd5b50565b600081359050610c8481610c5e565b92915050565b600060208284031215610ca057610c9f610ade565b5b6000610cae84828501610c75565b91505092915050565b600082825260208201905092915050565b7f43652062696c6c6574206e276573742070617320656e2076656e746500000000600082015250565b6000610cfe601c83610cb7565b9150610d0982610cc8565b602082019050919050565b60006020820190508181036000830152610d2d81610cf1565b9050919050565b7f5072697820696e737566666973616e7400000000000000000000000000000000600082015250565b6000610d6a601083610cb7565b9150610d7582610d34565b602082019050919050565b60006020820190508181036000830152610d9981610d5d565b9050919050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601160045260246000fd5b6000610dda82610ae3565b9150610de583610ae3565b9250828202610df381610ae3565b91508282048414831517610e0a57610e09610da0565b5b5092915050565b7f4e487b7100000000000000000000000000000000000000000000000000000000600052601260045260246000fd5b6000610e4b82610ae3565b9150610e5683610ae3565b925082610e6657610e65610e11565b5b828204905092915050565b610e7a81610bf1565b8114610e8557600080fd5b50565b600081519050610e9781610e71565b92915050565b600060208284031215610eb357610eb2610ade565b5b6000610ec184828501610e88565b91505092915050565b6000610ed582610ae3565b9150610ee083610ae3565b9250828203905081811115610ef857610ef7610da0565b5b92915050565b6000606082019050610f136000830186610bb8565b610f206020830185610bb8565b610f2d6040830184610be2565b949350505050565b6000604082019050610f4a6000830185610bb8565b610f576020830184610be2565b9392505050565b7f4d6f6e74616e7420696e737566666973616e7400000000000000000000000000600082015250565b6000610f94601383610cb7565b9150610f9f82610f5e565b602082019050919050565b60006020820190508181036000830152610fc381610f87565b9050919050565b600081519050610fd981610aed565b92915050565b600060208284031215610ff557610ff4610ade565b5b600061100384828501610fca565b91505092915050565b60008151905061101b81610c5e565b92915050565b60006020828403121561103757611036610ade565b5b60006110458482850161100c565b91505092915050565b7f566f7573206e276574657320706173206c652070726f70726965746169726500600082015250565b6000611084601f83610cb7565b915061108f8261104e565b602082019050919050565b600060208201905081810360008301526110b381611077565b9050919050565b7f4c65207072697820646f6974206574726520706f736974696600000000000000600082015250565b60006110f0601983610cb7565b91506110fb826110ba565b602082019050919050565b6000602082019050818103600083015261111f816110e3565b9050919050565b600060408201905061113b6000830185610be2565b6111486020830184610bb8565b9392505050565b7f4f776e61626c653a206e6577206f776e657220697320746865207a65726f206160008201527f6464726573730000000000000000000000000000000000000000000000000000602082015250565b60006111ab602683610cb7565b91506111b68261114f565b604082019050919050565b600060208201905081810360008301526111da8161119e565b9050919050565b7f4f776e61626c653a2063616c6c6572206973206e6f7420746865206f776e6572600082015250565b6000611217602083610cb7565b9150611222826111e1565b602082019050919050565b600060208201905081810360008301526112468161120a565b905091905056fea2646970667358221220f718130110c31c59aef372b0f64dbe5c2b6767e8dae86b1b7bbfd7dfc5ca9a9564736f6c634300081c0033\",\"linkReferences\":{},\"deployedLinkReferences\":{}}"));}),
"[project]/app/contracts/config.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "MARKETPLACE_ADDRESS",
    ()=>MARKETPLACE_ADDRESS,
    "TICKET_ADDRESS",
    ()=>TICKET_ADDRESS
]);
const MARKETPLACE_ADDRESS = "0xECCC70c077c4cE49F98e7fd9792A307e6Ef91F51";
const TICKET_ADDRESS = "0x7f15c04786126BaccEF35Edd1edE23f7496BA193";
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$contracts$2f$TicketMarketplace$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/app/contracts/TicketMarketplace.json (json)"); // L'ABI
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$contracts$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/contracts/config.ts [app-ssr] (ecmascript)"); // L'Adresse
"use client"; // Obligatoire pour utiliser des boutons et des états dans Next.js
;
;
;
;
;
function Home() {
    // --- VARIABLES D'ÉTAT (La mémoire du composant) ---
    const [account, setAccount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    // --- 1. FONCTION : CONNECTER METAMASK ---
    const connectWallet = async ()=>{
        if (window.ethereum) {
            try {
                // Demande la connexion à Metamask
                const accounts = await window.ethereum.request({
                    method: "eth_requestAccounts"
                });
                setAccount(accounts[0]);
                setStatus("Connecté ! ✅");
            } catch (error) {
                console.error(error);
                setStatus("Erreur de connexion ❌");
            }
        } else {
            alert("Installe Metamask !");
        }
    };
    // --- 2. FONCTION : ACHETER UN BILLET ---
    const buyTicket = async ()=>{
        if (!account) return;
        try {
            setLoading(true);
            setStatus("Préparation de la transaction... ⏳");
            // A. Configuration de la connexion
            // On se connecte à la blockchain via le navigateur (Metamask)
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            // B. Création de l'objet Contrat
            // On dit : "Je veux parler à CE contrat, avec CETTE structure (ABI), en utilisant CE portefeuille (signer)"
            const marketplaceContract = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$contracts$2f$config$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["MARKETPLACE_ADDRESS"], __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$contracts$2f$TicketMarketplace$2e$json__$28$json$29$__["default"].abi, signer);
            // C. L'appel à la fonction (comme dans ton script Hardhat)
            const price = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].parseEther("0.1");
            // On appelle la fonction du Smart Contract
            const tx = await marketplaceContract.buyInitialTicket(1, {
                value: price
            });
            setStatus("Transaction envoyée ! Attente de validation... ⛓️");
            // D. Attente de la confirmation
            await tx.wait();
            setStatus("Félicitations ! Billet acheté avec succès 🎉");
            setLoading(false);
        } catch (error) {
            console.error(error);
            // Gestion des erreurs (ex: fonds insuffisants, rejet par l'utilisateur)
            if (error.code === "ACTION_REJECTED") {
                setStatus("Transaction annulée par l'utilisateur 🛑");
            } else {
                setStatus("Erreur lors de l'achat ❌");
            }
            setLoading(false);
        }
    };
    // --- 3. L'INTERFACE GRAPHIQUE (HTML) ---
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
        className: "flex min-h-screen flex-col items-center justify-center p-24 bg-slate-900 text-white",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                className: "text-4xl font-bold mb-8",
                children: "🎟️ NFT Ticket Marketplace"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 81,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "border border-slate-700 p-8 rounded-xl bg-slate-800 shadow-xl text-center",
                children: [
                    !account ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: connectWallet,
                        className: "bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition",
                        children: "Connecter Wallet 🦊"
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 87,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "space-y-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-green-400",
                                children: [
                                    "Connecté : ",
                                    account.slice(0, 6),
                                    "...",
                                    account.slice(-4)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 95,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "bg-slate-700 p-4 rounded-lg",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-xl font-semibold",
                                        children: "Concert Exclusif"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 98,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-gray-400 mb-4",
                                        children: "Prix : 0.1 Sepolia ETH"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 99,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: buyTicket,
                                        disabled: loading,
                                        className: `w-full py-3 px-6 rounded-lg font-bold transition ${loading ? "bg-gray-500 cursor-not-allowed" : "bg-purple-600 hover:bg-purple-700 text-white"}`,
                                        children: loading ? "En cours..." : "Acheter le Billet 🎫"
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 97,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 94,
                        columnNumber: 11
                    }, this),
                    status && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-6 text-sm font-medium animate-pulse",
                        children: status
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 118,
                        columnNumber: 20
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 83,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 80,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__55fc9510._.js.map