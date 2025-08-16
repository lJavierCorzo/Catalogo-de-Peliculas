<?php

namespace app\models;

use Yii;

/**
 * This is the model class for table "compania".
 *
 * @property int $compania_id
 * @property string $nombre
 * @property string $fundacion
 * @property int $pais_id
 * @property string $pagina
 * @property string $duenio
 * @property string $telefono
 * @property string $direccion
 *
 * @property Pais $pais
 * @property Pelicula[] $peliculas
 * @property Produccion[] $produccions
 */
class Compania extends \yii\db\ActiveRecord
{
    /**
     * {@inheritdoc}
     */
    public static function tableName()
    {
        return 'compania';
    }

    /**
     * {@inheritdoc}
     */
    public function rules()
    {
        return [
            [['nombre', 'fundacion', 'pais_id', 'pagina', 'duenio', 'telefono', 'direccion'], 'required'],
            [['fundacion'], 'safe'],
            [['pais_id'], 'integer'],
            [['pagina', 'duenio', 'direccion'], 'string'],
            [['nombre'], 'string', 'max' => 40],
            [['telefono'], 'string', 'max' => 10],
            [['pais_id'], 'exist', 'skipOnError' => true, 'targetClass' => Pais::class, 'targetAttribute' => ['pais_id' => 'pais_id']],
        ];
    }

    /**
     * {@inheritdoc}
     */
    public function attributeLabels()
    {
        return [
            'compania_id' => 'Compania ID',
            'nombre' => 'Nombre',
            'fundacion' => 'Fundacion',
            'pais_id' => 'Pais ID',
            'pagina' => 'Pagina',
            'duenio' => 'Duenio',
            'telefono' => 'Telefono',
            'direccion' => 'Direccion',
        ];
    }

    /**
     * Gets query for [[Pais]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPais()
    {
        return $this->hasOne(Pais::class, ['pais_id' => 'pais_id']);
    }

    /**
     * Gets query for [[Peliculas]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getPeliculas()
    {
        return $this->hasMany(Pelicula::class, ['pelicula_id' => 'pelicula_id'])->viaTable('produccion', ['compania_id' => 'compania_id']);
    }

    /**
     * Gets query for [[Produccions]].
     *
     * @return \yii\db\ActiveQuery
     */
    public function getProduccions()
    {
        return $this->hasMany(Produccion::class, ['compania_id' => 'compania_id']);
    }
}
