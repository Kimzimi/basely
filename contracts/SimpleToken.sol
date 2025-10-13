// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title SimpleToken
 * @dev Basic ERC20-like token contract with unique parameters per deployment
 * @notice Deployment fee is collected in constructor and sent to fee collector
 */
contract SimpleToken {
    string public name;
    string public symbol;
    uint8 public decimals;
    uint256 public totalSupply;
    address public owner;
    uint256 public createdAt;
    address public feeCollector;
    uint256 public deploymentFee;

    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;

    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event Mint(address indexed to, uint256 value);
    event FeeCollected(address indexed collector, uint256 amount);

    constructor(
        string memory _name,
        string memory _symbol,
        uint8 _decimals,
        uint256 _initialSupply,
        address _feeCollector
    ) payable {
        require(_feeCollector != address(0), "Invalid fee collector address");
        require(msg.value > 0, "Deployment fee required");

        name = _name;
        symbol = _symbol;
        decimals = _decimals;
        totalSupply = _initialSupply * 10**uint256(_decimals);
        owner = msg.sender;
        createdAt = block.timestamp;
        feeCollector = _feeCollector;
        deploymentFee = msg.value;

        balanceOf[msg.sender] = totalSupply;

        // Transfer deployment fee to fee collector
        (bool success, ) = _feeCollector.call{value: msg.value}("");
        require(success, "Fee transfer failed");

        emit Transfer(address(0), msg.sender, totalSupply);
        emit FeeCollected(_feeCollector, msg.value);
    }

    function transfer(address _to, uint256 _value) public returns (bool success) {
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        emit Transfer(msg.sender, _to, _value);
        return true;
    }

    function approve(address _spender, uint256 _value) public returns (bool success) {
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }

    function transferFrom(address _from, address _to, uint256 _value) public returns (bool success) {
        require(_value <= balanceOf[_from], "Insufficient balance");
        require(_value <= allowance[_from][msg.sender], "Insufficient allowance");
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        emit Transfer(_from, _to, _value);
        return true;
    }

    function mint(address _to, uint256 _amount) public {
        require(msg.sender == owner, "Only owner can mint");
        totalSupply += _amount;
        balanceOf[_to] += _amount;
        emit Mint(_to, _amount);
        emit Transfer(address(0), _to, _amount);
    }

    function getContractInfo() public view returns (
        string memory _name,
        string memory _symbol,
        uint256 _totalSupply,
        address _owner,
        uint256 _createdAt,
        address _feeCollector,
        uint256 _deploymentFee
    ) {
        return (name, symbol, totalSupply, owner, createdAt, feeCollector, deploymentFee);
    }
}
