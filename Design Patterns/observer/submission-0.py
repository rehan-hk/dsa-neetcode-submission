from abc import ABC, abstractmethod


class Observer(ABC):
    @abstractmethod
    def notify(self, item_name: str) -> None:
        pass


class Customer(Observer):
    def __init__(self, name: str) -> None:
        self.name = name
        self.notifications = 0

    def notify(self, item_name: str) -> None:
        self.notifications += 1

    def countNotifications(self) -> int:
        return self.notifications


class OnlineStoreItem:
    def __init__(self, item_name: str, stock: int) -> None:
        self.item_name = item_name
        self.stock = stock
        self.observers: list[Observer] = []

    def subscribe(self, observer: Observer) -> None:
        self.observers.append(observer)

    def unsubscribe(self, observer: Observer) -> None:
        self.observers = [
            existing
            for existing in self.observers
            if existing is not observer
        ]

    def updateStock(self, new_stock: int) -> None:
        was_out_of_stock = self.stock <= 0
        self.stock = new_stock

        if was_out_of_stock and new_stock > 0:
            for observer in self.observers:
                observer.notify(self.item_name)