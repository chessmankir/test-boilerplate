import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsValidCommentText(validationOptions?: ValidationOptions) {
    return function (object: object, propertyName: string): void {
        registerDecorator({
            name: 'isValidCommentText',
            target: object.constructor,
            propertyName,
            options: validationOptions,
            validator: {
                validate(value: unknown, args: ValidationArguments): boolean {
                    const dto = args.object as { rating?: number };

                    if (dto.rating === 1 || dto.rating === 5) {
                        return true;
                    }

                    if (dto.rating !== undefined && dto.rating >= 2 && dto.rating <= 4) {
                        return typeof value === 'string' && value.trim().length >= 10;
                    }

                    return false;
                },
                defaultMessage(): string {
                    return 'Text is required and must contain at least 10 characters when rating is from 2 to 4';
                },
            },
        });
    };
}
