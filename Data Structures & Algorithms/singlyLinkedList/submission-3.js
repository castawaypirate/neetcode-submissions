class Node {
  constructor(next, value) {
    this.next = next;
    this.value = value;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  /**
   * @param {number} index
   * @return {number}
   */
  get(index) {
    if (index < 0 || this.size < index) {
      return -1;
    }
    let current = this.head;
    if (!current) {
      return -1;
    }
    while (index) {
      current = current.next;
      index--;
    }

    if (!current) {
      return -1;
    }

    return current.value;
  }

  /**
   * @param {number} val
   * @return {void}
   */
  insertHead(val) {
    if (!this.head) {
      this.head = new Node(null, val);
      this.tail = this.head;
      this.size++;
      return;
    }

    const newHead = new Node(this.head, val);
    this.head = newHead;
    this.size++;
  }

  /**
   * @param {number} val
   * @return {void}
   */
  insertTail(val) {
    if (!this.tail) {
      this.tail = new Node(null, val);
      this.head = this.tail;
      this.size++;
      return;
    }

    const newTail = new Node(null, val);
    this.tail.next = newTail;
    this.tail = newTail;
    this.size++;

    let current = this.head;
    while (current) {
        console.log(current.value)
        current = current.next
    }
    console.log("###")
  }

  /**
   * @param {number} index
   * @return {boolean}
   */
  remove(index) {
    if (index >= this.size) {
      return false;
    }
    if (index < 0) {
      return false;
    }
    if (index === 0) {
      this.head = this.head.next;
      this.size--;
      if (this.size === 0) {
        this.head = null;
        this.tail = null;
      }
      return true;
    }
    let current = this.head;
    if (!current) {
      return false;
    }
    while (index - 1 > 0) {
      current = current.next;
      index--;
    }

    if (!current) {
      return false;
    }

    if (current.next?.next) {
      current.next = current.next.next;
    } else {
      current.next = null;
      this.tail = current;
    }
    this.size--;
    if (this.size === 0) {
      this.head = null;
      this.tail = null;
    }

    return true;
  }

  /**
   * @return {number[]}
   */
  getValues() {
    let current = this.head;
    const arr = [];
    while (current) {
      arr.push(current.value);
      current = current.next;
    }
    return arr;
  }
}

