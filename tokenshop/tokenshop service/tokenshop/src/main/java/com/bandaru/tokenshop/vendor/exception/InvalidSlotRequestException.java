package com.bandaru.tokenshop.vendor.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

@ResponseStatus(HttpStatus.BAD_REQUEST)
public class InvalidSlotRequestException extends RuntimeException {

    public InvalidSlotRequestException(String message) {
        super(message);
    }
}
