package com.mx.xia.exception;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ResponseStatus;

import lombok.Getter;

/**
 * The Class BadRequestException.
 */
@Getter
@ResponseStatus(value = HttpStatus.INTERNAL_SERVER_ERROR) // 400
public class BadRequestException extends RuntimeException {

	/** The Constant serialVersionUID. */
	private static final long serialVersionUID = 1L;

	public BadRequestException(String exception) {
		super(exception);
	}
}
